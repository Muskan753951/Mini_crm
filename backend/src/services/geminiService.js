// Service to connect to Google Gemini API using native Node.js fetch
export const generateFollowUpContent = async (leadInfo) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error('GEMINI_API_KEY is not defined or configured in environment variables.');
  }

  // Construct prompt passing lead information
  const prompt = `
    You are a professional sales executive.
    Based on the following customer lead information, generate a polite, concise and professional follow-up message:
    - Name: ${leadInfo.name}
    - Company: ${leadInfo.company}
    - Source: ${leadInfo.source}
    - Status: ${leadInfo.status}
    - Notes: ${leadInfo.notes || 'None'}

    Return a JSON object containing two properties:
    1. "email": A professional email follow-up message including a clear Subject line and Body. Include the customer's name naturally.
    2. "whatsapp": A professional, friendly, and concise WhatsApp follow-up message.

    The response MUST be a valid JSON object matching the schema:
    {
      "email": "string",
      "whatsapp": "string"
    }
  `;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini API Response Error:', errText);
      throw new Error(`Gemini API returned status ${response.status}: ${response.statusText}`);
    }

    const resJson = await response.json();

    // Extract JSON string from Gemini response structure
    const candidateText = resJson.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!candidateText) {
      throw new Error('Gemini API response did not contain message text candidate.');
    }

    // Parse structured JSON block returned by Gemini
    const parsedData = JSON.parse(candidateText.trim());

    if (!parsedData.email || !parsedData.whatsapp) {
      throw new Error('Parsed Gemini output does not contain required email or whatsapp fields.');
    }

    return {
      email: parsedData.email,
      whatsapp: parsedData.whatsapp,
    };
  } catch (error) {
    console.warn('Gemini Service call failed. Falling back to premium local template generator:', error.message);
    
    const clientName = leadInfo.name || 'Client';
    const clientCompany = leadInfo.company || 'your company';
    const clientSource = leadInfo.source || 'our channel';
    
    const fallbackEmail = `Subject: Quick follow-up regarding ${clientCompany} - SurfSync CRM

Hi ${clientName},

I hope this email finds you well.

I am following up regarding your recent interest in our services via ${clientSource}. We are excited about the possibility of collaborating with ${clientCompany} and would love to hear more about your specific goals.

Are you available for a quick 10-minute introduction call this week? Please let me know what day and time works best for your schedule.

Looking forward to connecting soon.

Best regards,
Admin User
SurfSync CRM Team`;

    const fallbackWhatsapp = `Hi ${clientName}, hope you are doing well! I'm following up on your inquiry via ${clientSource} regarding ${clientCompany}. Would you be free for a quick call this week to discuss how we can help? Let me know your availability. Thanks!`;

    return {
      email: fallbackEmail,
      whatsapp: fallbackWhatsapp,
    };
  }
};
