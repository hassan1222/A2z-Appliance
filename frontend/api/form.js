const backendURL = process.env.REACT_APP_BackendURL 

export const submitEmail = async (formData) => {
  try {
    const emailResponse = await fetch(`${backendURL}/api/send-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!emailResponse.ok) {
      throw new Error("Failed to send email");
    }

    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    // console.error("Error submitting contact form:", error.message);
    return { success: false, message: error.message };
  }
};


