import { signIn } from "@/auth";

// signIn() is from Auth.js (not covered in lecture, Auth.js is allowed in the assignment).
// It sends the user to the GitHub page to give permission.

export default function SignInButton() {
    return (
        <form
            action={async () => {
                "use server";
                await signIn("github");
            }}
        >
            <button type="submit" className="btn">Sign in with GitHub</button>
        </form>
    );
}
