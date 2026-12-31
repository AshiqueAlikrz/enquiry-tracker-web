import { LogOut } from "lucide-react";
import { SubmitButton } from "@/components/forms/submit-button";
import { logOut } from "../actions";

export function LogoutButton() {
  return (
    <form action={logOut}>
      <SubmitButton
        variant="ghost"
        className="h-10 gap-2.5 px-3 text-muted-foreground lg:w-full lg:justify-start"
      >
        <LogOut aria-hidden className="size-4.5 max-sm:hidden" />
        Logout
      </SubmitButton>
    </form>
  );
}
