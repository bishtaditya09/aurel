const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const CREATOR_CONTACT_EMAIL = 'aurel.queries@gmail.com';

export function getCurrencyForRegion(region) {
  if (region === 'India') return 'INR';
  if (region === 'International') return 'USD';
  return '';
}

/**
 * Submits consultation enquiries asynchronously to Web3Forms via JSON POST.
 */
export async function submitConsultationRequest(formData) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    throw new Error(
      `Enquiry service is not configured. Please reach out directly at ${CREATOR_CONTACT_EMAIL}.`
    );
  }

  const currency = getCurrencyForRegion(formData.projectRegion);
  const location = formData.projectLocation.trim() || 'Not specified';

  let response;
  try {
    response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: 'New AUREL Enquiry',
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        project_type: formData.projectType,
        region: formData.projectRegion,
        location,
        currency,
        budget: formData.budget,
        message: formData.description.trim(),
        botcheck: Boolean(formData.botcheck),
      }),
    });
  } catch {
    throw new Error(
      'Network error while sending your enquiry. Please check your connection and try again.'
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.message || 'Unable to submit your enquiry right now. Please try again.'
    );
  }

  return {
    success: true,
    submittedAt: new Date().toISOString(),
  };
}
