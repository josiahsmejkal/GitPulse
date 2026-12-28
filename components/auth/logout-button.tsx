import { signOut } from "@/lib/auth";

export function LogoutButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <button className="secondary auth-button" type="submit">
        Sign Out
      </button>
    </form>
  );
}
