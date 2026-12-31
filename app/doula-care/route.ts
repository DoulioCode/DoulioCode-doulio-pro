import { doulaCareStoreUrl } from "@/config/site";

/** Sends visitors to the family app ("Doulio: Doula Care") in their own phone's store. */
export function GET(request: Request) {
  return Response.redirect(doulaCareStoreUrl(request.headers.get("user-agent")), 307);
}
