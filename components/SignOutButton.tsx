import { signOut } from "@/auth";

// signOut() is from Auth.js (not covered in lecture), it ends the session.

export default function SignOutButton() {
    return (
        <form
            action={async () => {
                "use server";
                await signOut();
            }}
        >
            <button type="submit" className="btn btn-secondary">Sign out</button>
        </form>
    );
}
