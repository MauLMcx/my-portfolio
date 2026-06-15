/* ============================================
   contact.js — Contact Form & localStorage CRM
   ============================================ */

const STORAGE_KEY = 'contactSubmissions';

/**
 * Get all submissions from localStorage
 */
function getSubmissions() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Save a new submission to localStorage
 */
function saveSubmission(submission) {
  const submissions = getSubmissions();
  submissions.push({
    ...submission,
    id: Date.now(),
    timestamp: new Date().toISOString(),
    status: 'new'
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
}

/**
 * Validate the contact form
 */
function validateForm() {
  const nameInput = document.getElementById('name');
  const serviceSelect = document.getElementById('service');
  const messageTextarea = document.getElementById('message');

  let isValid = true;

  // Validate name
  if (!nameInput.value.trim()) {
    nameInput.parentElement.classList.add('error');
    isValid = false;
  } else {
    nameInput.parentElement.classList.remove('error');
  }

  // Validate service
  if (!serviceSelect.value) {
    serviceSelect.parentElement.classList.add('error');
    isValid = false;
  } else {
    serviceSelect.parentElement.classList.remove('error');
  }

  // Validate message
  if (!messageTextarea.value.trim()) {
    messageTextarea.parentElement.classList.add('error');
    isValid = false;
  } else {
    messageTextarea.parentElement.classList.remove('error');
  }

  return isValid;
}

/**
 * Initialize contact form
 */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success');

  if (!form) return;

  // Clear error on input
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.parentElement.classList.remove('error');
    });

    field.addEventListener('change', () => {
      field.parentElement.classList.remove('error');
    });
  });

  // Handle form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const nameInput = document.getElementById('name');
    const serviceSelect = document.getElementById('service');
    const messageTextarea = document.getElementById('message');

    // Save to localStorage CRM
    saveSubmission({
      name: nameInput.value.trim(),
      service: serviceSelect.value,
      serviceLabel: serviceSelect.options[serviceSelect.selectedIndex].text,
      message: messageTextarea.value.trim()
    });

    // Show success message
    form.style.display = 'none';
    successMessage.classList.add('active');

    // Reset form after delay
    setTimeout(() => {
      form.reset();
      form.style.display = 'block';
      successMessage.classList.remove('active');
    }, 4000);
  });
});
