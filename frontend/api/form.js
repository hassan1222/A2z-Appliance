const backendURL = process.env.REACT_APP_BackendURL 

export const submitEmail = async (formData) => {
  try {
    // send emal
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

    const saveResponse = await fetch(`${backendURL}/api/send`, {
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


