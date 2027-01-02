import { androidFilename, getAndroidPackage } from "@/lib/android-package";
import { downloadResponse } from "@/lib/download-response";

export async function GET(request: Request) {
  return downloadResponse(request, await getAndroidPackage(), androidFilename, "application/vnd.android.package-archive");
}

export { GET as HEAD };
