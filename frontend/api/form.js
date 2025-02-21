const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const submitEmail = async (formData) => {
  try {
    // send email
    const emailResponse = await fetch(`${BASE_URL}/api/send-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!emailResponse.ok) {
      throw new Error("Failed to send email");
    }

    // save contact form details
    const saveResponse = await fetch(`${BASE_URL}/api/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!saveResponse.ok) {
      throw new Error("Failed to save contact form details");
    }

    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    // console.error("Error submitting contact form:", error.message);
    return { success: false, message: error.message };
  }
};


