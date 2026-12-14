import { useUser } from "../context/userContext";

function ProfileCard() {
    const { userName, avatar, email, phone, bio, birthDate } = useUser();

    return (
        <section className="profile-card">
            <div className="profile">
                <div className="avatar">
                    {avatar ? (
                        <img src={avatar} alt="avatar" />
                    ) : (
                        <div className="avatar-placeholder">
                            {userName.charAt(0).toUpperCase() || "?"}
                        </div>
                    )}
                </div>
                <div className="profile-info">
                    <h2>{userName}</h2>
                    <p>@nickname</p>
                </div>
            </div>

            <div className="profile-details">
                <p>
                    <strong>Email:</strong>{" "}
                    {email || "Не указан"}
                </p>
                <p>
                    <strong>Телефон:</strong>{" "}
                    {phone || "Не указан"}
                </p>
                <p>
                    <strong>Дата рождения:</strong>{" "}
                    {birthDate || "Не указана"}
                </p>
            </div>

            {bio && (
                <div className="profile-bio">
                    <h3>О себе</h3>
                    <p>{bio}</p>
                </div>
            )}
        </section>
    );
}

export default ProfileCard;