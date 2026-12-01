import { auth } from "@/auth";
import SignInButton from "@/components/SignInButton";
import SignOutButton from "@/components/SignOutButton";
import ProfileCard from "@/components/ProfileCard";

export default async function Home() {
    // auth() is from Auth.js, it was not covered in lecture.
    // It gives the current session, or null if the user is not signed in.
    const session = await auth();

    if (!session || !session.user) {
        return (
            <main className="container">
                <h1>Simple OAuth App</h1>
                <p>Sign in to see your GitHub profile information.</p>
                <SignInButton />
            </main>
        );
    }

    return (
        <main className="container">
            <h1>Simple OAuth App</h1>
            <p>You are signed in with GitHub.</p>
            <ProfileCard
                name={session.user.name}
                email={session.user.email}
                image={session.user.image}
                expires={session.expires}
            />
            <SignOutButton />
        </main>
    );
}
