import SessionTimer from "./SessionTimer";

export default function ProfileCard({
    name,
    email,
    image,
    expires,
}: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    expires: string;
}) {



    return (
        <div className="card">
            {image && <img src={image} alt="Profile picture" className="avatar" />}
            <h2>{name}</h2>
            <span className="badge">Signed in with GitHub</span>
            <div className="info">
                <p><strong>Email:</strong> {email ?? "No public email"}</p>
                <p><strong>Access:</strong> read-only (profile and email)</p>
                <SessionTimer expires={expires} />
            </div>
        </div>
    );
}
