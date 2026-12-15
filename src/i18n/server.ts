import { cookies, headers } from "next/headers";
import { LOCALE_COOKIE_NAME, resolveLocale, type Locale } from "./config";

export async function getRequestLocale(): Promise<Locale> {
    const cookieStore = await cookies();
    const headerStore = await headers();

    return resolveLocale({
        cookieValue: cookieStore.get(LOCALE_COOKIE_NAME)?.value,
        acceptLanguage: headerStore.get("accept-language"),
    });
}
