"use server";

const FRAPPE_BASE_URL = process.env.FRAPPE_BASE_URL || "https://admin.pcfyemen.org";
const FRAPPE_AUTH_TOKEN = process.env.FRAPPE_AUTH_TOKEN;

async function incrementView(endpoint: string, slug: string) {
  const url = new URL(`${FRAPPE_BASE_URL.replace(/\/$/, "")}/api/method/simsaar_site.api.${endpoint}`);
  
  try {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    if (FRAPPE_AUTH_TOKEN) {
      headers.Authorization = FRAPPE_AUTH_TOKEN;
    }

    const res = await fetch(url.toString(), {
      method: "POST",
      headers,
      body: JSON.stringify({ slug }),
      cache: "no-store",
    });

    if (!res.ok) {
        console.error(`Failed to increment view for ${slug} on ${endpoint}: ${res.statusText}`);
    }
  } catch (error) {
    console.error(`Error incrementing view for ${slug}:`, error);
  }
}

export async function incrementProgramView(slug: string) {
  await incrementView("increment_program_view", slug);
}

export async function incrementProjectView(slug: string) {
  await incrementView("increment_project_view", slug);
}

export async function incrementNewsView(slug: string) {
  await incrementView("increment_news_view", slug);
}

export async function subscribeToNewsletter(email: string) {
  const url = new URL(`${FRAPPE_BASE_URL.replace(/\/$/, "")}/api/method/simsaar_site.api.subscribe_newsletter`);
  url.searchParams.append("email", email);

  try {
    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    const data = await res.json().catch(() => ({}));
    
    let finalMessage = data.message;
    if (finalMessage && typeof finalMessage === "object") {
      finalMessage = finalMessage.message || JSON.stringify(finalMessage);
    }
    
    return {
      success: res.ok,
      message: finalMessage,
    };
  } catch (error) {
    console.error(`Error subscribing newsletter for ${email}:`, error);
    return {
      success: false,
      message: null,
    };
  }
}
