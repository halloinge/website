import { getUsbImage, usbFilename } from "@/lib/usb-image";
import { downloadResponse } from "@/lib/download-response";

export async function GET(request: Request) {
  return downloadResponse(request, await getUsbImage(), usbFilename, "application/gzip");
}

export { GET as HEAD };
