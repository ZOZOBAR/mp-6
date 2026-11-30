export default function ProfileCard({
    name,
    email,
    image,
}: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
}) {
    return (
        <div className="card">
            {image && <img src={image} alt="Profile picture" className="avatar" />}
            <h2>{name}</h2>
            <p>{email}</p>
        </div>
    );
}
