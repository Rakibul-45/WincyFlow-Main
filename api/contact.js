export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields."
      });
    }

    // Basic email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
    const safeName = esc(name), safeEmail = esc(email), safeMessage = esc(message).replace(/\n/g, "<br>");

    // Send email through Resend
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`
      },

      body: JSON.stringify({
        from: "WincyFlow <hasan@wincyflow.com>",
        to: ["hasan@wincyflow.com"],
        reply_to: email,
        subject: `New WincyFlow enquiry from ${String(name).replace(/[\r\n]+/g, " ")}`,

        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2>New WincyFlow Enquiry</h2>

            <p><strong>Name:</strong> ${safeName}</p>

            <p><strong>Email:</strong> ${safeEmail}</p>

            <p><strong>How can we help?</strong></p>

            <p>${safeMessage}</p>

            <hr />

            <p>
              This message was submitted through the WincyFlow website.
            </p>
          </div>
        `
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Resend error:", data);

      return res.status(500).json({
        success: false,
        message: "Unable to send your message."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message sent successfully."
    });

  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong."
    });
  }
}



