<script setup lang="ts">
import { profile } from '~/data/site'

interface ContactResponse {
  ok: boolean
  message?: string
}

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  company: '' // honeypot — must stay empty
})

const errors = reactive<Record<string, string>>({})
const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
const serverMessage = ref('')

const mailtoFallback = computed(() => {
  const subject = form.subject?.trim() || 'Project enquiry'
  const body = form.message?.trim() || ''
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

function clearError(field: string) {
  if (errors[field]) delete errors[field]
}

function validate() {
  Object.keys(errors).forEach((key) => delete errors[key])

  if (form.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.'
  if (form.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (form.message.trim().length < 20) errors.message = 'Please add a little more detail (20 characters minimum).'

  return Object.keys(errors).length === 0
}

async function submit() {
  if (status.value === 'sending') return
  serverMessage.value = ''

  if (!validate()) {
    await nextTick()
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }

  status.value = 'sending'

  try {
    await $fetch<ContactResponse>('/api/contact', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        company: form.company
      }
    })
    status.value = 'success'
  } catch (error) {
    const payload = (
      error as { data?: { message?: string; data?: { message?: string } } }
    ).data
    serverMessage.value =
      payload?.data?.message ??
      payload?.message ??
      'The message could not be sent. Please email me directly and I will reply from there.'
    status.value = 'error'
  }
}

function reset() {
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
  status.value = 'idle'
  serverMessage.value = ''
}
</script>

<template>
  <div class="contact-form-wrap">
    <div v-if="status === 'success'" class="success" role="status" aria-live="polite">
      <span class="success-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="m5 12 4.5 4.5L19 7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <h2 class="success-title">Message sent.</h2>
      <p class="success-text">
        Thanks for reaching out. I read every message and usually reply within two working days.
      </p>
      <button type="button" class="btn btn--ghost" @click="reset">Send another message</button>
    </div>

    <form v-else class="form" novalidate @submit.prevent="submit">
      <div class="field-row">
        <div class="field">
          <label for="name">Name</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            name="name"
            autocomplete="name"
            placeholder="Your name"
            :aria-invalid="Boolean(errors.name)"
            :aria-describedby="errors.name ? 'name-error' : undefined"
            @input="clearError('name')"
          />
          <p v-if="errors.name" id="name-error" class="error">{{ errors.name }}</p>
        </div>

        <div class="field">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="you@company.com"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="errors.email ? 'email-error' : undefined"
            @input="clearError('email')"
          />
          <p v-if="errors.email" id="email-error" class="error">{{ errors.email }}</p>
        </div>
      </div>

      <div class="field">
        <label for="subject">Subject</label>
        <input
          id="subject"
          v-model="form.subject"
          type="text"
          name="subject"
          placeholder="What is this about?"
          :aria-invalid="Boolean(errors.subject)"
          :aria-describedby="errors.subject ? 'subject-error' : undefined"
          @input="clearError('subject')"
        />
        <p v-if="errors.subject" id="subject-error" class="error">{{ errors.subject }}</p>
      </div>

      <div class="field">
        <label for="message">Message</label>
        <textarea
          id="message"
          v-model="form.message"
          name="message"
          rows="6"
          placeholder="Tell me about the project, the timeline, and what success looks like."
          :aria-invalid="Boolean(errors.message)"
          :aria-describedby="errors.message ? 'message-error' : undefined"
          @input="clearError('message')"
        />
        <p v-if="errors.message" id="message-error" class="error">{{ errors.message }}</p>
      </div>

      <!-- Honeypot: hidden from people, tempting to bots -->
      <div class="honeypot" aria-hidden="true">
        <label for="company">Company</label>
        <input id="company" v-model="form.company" type="text" name="company" tabindex="-1" autocomplete="off" />
      </div>

      <div class="form-foot">
        <button type="submit" class="btn btn--coral" :disabled="status === 'sending'">
          <span v-if="status === 'sending'" class="spinner" aria-hidden="true" />
          {{ status === 'sending' ? 'Sending…' : 'Send message' }}
          <svg
            v-if="status !== 'sending'"
            class="btn-arrow"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <path d="M3 8h10M9 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <p class="form-note">Your details are only used to reply to this enquiry.</p>
      </div>

      <div v-if="status === 'error'" class="form-error" role="alert">
        <p>{{ serverMessage }}</p>
        <a :href="mailtoFallback" class="link">Email me directly instead</a>
      </div>
    </form>
  </div>
</template>

<style scoped>
.contact-form-wrap {
  min-width: 0;
}

/* The form card carries a coral spine, echoing the contact CTA below. */
.form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: clamp(1.25rem, 3.5vw, 1.75rem);
  border: 1px solid var(--line);
  border-top: 3px solid var(--coral);
  border-radius: var(--radius);
  background-color: var(--surface);
  background-image: radial-gradient(70% 50% at 100% 0%, color-mix(in srgb, var(--coral) 7%, transparent) 0%, transparent 70%);
  box-shadow: 0 22px 46px -30px color-mix(in srgb, var(--coral) 55%, transparent);
}

.field-row {
  display: grid;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .field-row {
    grid-template-columns: 1fr 1fr;
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.field label {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

.field input,
.field textarea {
  width: 100%;
  padding: 0.75rem 0.85rem;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg);
  color: var(--ink);
  font: inherit;
  font-size: 0.9375rem;
  line-height: 1.5;
  transition: border-color 0.2s, box-shadow 0.2s, background-color 0.2s;
}

.field textarea {
  resize: vertical;
  min-height: 8.5rem;
}

.field input::placeholder,
.field textarea::placeholder {
  color: var(--muted-2);
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--surface);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.field input[aria-invalid="true"],
.field textarea[aria-invalid="true"] {
  border-color: var(--danger);
}

.field input[aria-invalid="true"]:focus,
.field textarea[aria-invalid="true"]:focus {
  border-color: var(--danger);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--danger) 18%, transparent);
}

.error {
  font-size: 0.75rem;
  color: var(--danger);
}

.honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.form-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 0.25rem;
}

.form-note {
  font-size: 0.75rem;
  color: var(--muted-2);
  max-width: 26ch;
}

.spinner {
  width: 13px;
  height: 13px;
  border: 1.5px solid color-mix(in srgb, currentColor 35%, transparent);
  border-top-color: currentColor;
  border-radius: 999px;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.form-error {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.9rem 1rem;
  border: 1px solid color-mix(in srgb, var(--danger) 55%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--danger) 8%, transparent);
  font-size: 0.8125rem;
  color: var(--ink);
}

.form-error .link {
  align-self: flex-start;
  font-size: 0.8125rem;
  color: var(--danger);
}

@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation-duration: 2.4s;
  }
}

/* Success: aqua panel with a cyan spine, matching the writing tint. */
.success {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border: 1px solid color-mix(in srgb, var(--cyan) 36%, transparent);
  border-top: 3px solid var(--cyan);
  border-radius: var(--radius);
  background-color: var(--aqua);
  background-image: radial-gradient(64% 70% at 100% 0%, color-mix(in srgb, var(--cyan) 18%, transparent) 0%, transparent 70%);
  box-shadow: 0 22px 46px -30px color-mix(in srgb, var(--cyan) 55%, transparent);
}

.success-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid color-mix(in srgb, var(--cyan) 46%, transparent);
  border-radius: 999px;
  background: var(--surface);
  color: var(--cyan-ink);
}

.success-icon svg {
  width: 20px;
  height: 20px;
}

.success-title {
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: -0.03em;
}

.success-text {
  font-size: 0.9375rem;
  color: var(--ink-soft);
  max-width: 42ch;
}

.success .btn {
  margin-top: 0.5rem;
  border-color: color-mix(in srgb, var(--cyan) 46%, transparent);
  background: var(--surface);
}

.success .btn:hover {
  border-color: var(--cyan);
  background: var(--surface);
  color: var(--cyan-ink);
}
</style>
