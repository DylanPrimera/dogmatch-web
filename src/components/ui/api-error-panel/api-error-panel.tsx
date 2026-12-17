import { AutoSignOut } from "@/components/auth/auto-sign-out/auto-sign-out";
import { SessionSignOutButton } from "@/components/auth/session-sign-out-button/session-sign-out-button";
import { Notice } from "@/components/ui/notice/notice";
import type { ApiError } from "@/interfaces/api-error";
import { sessionValidationErrorCode } from "@/lib/session-error-codes";
import { errorMessage } from "@/utils/error-messages";

export function ApiErrorPanel({ error }: { error: ApiError }) {
  if (error.code === "ACCOUNT_DELETED") {
    return (
      <div className="mx-auto max-w-2xl">
        <AutoSignOut />
      </div>
    );
  }
  if (error.code === sessionValidationErrorCode) {
    return (
      <div className="mx-auto max-w-2xl">
        <Notice tone="error">No pudimos validar tu sesión</Notice>
        <div className="mt-4">
          <SessionSignOutButton />
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-2xl">
      <Notice tone="error">{errorMessage(error.code)}</Notice>
    </div>
  );
}
