import { useUser } from "../context/userContext";

function useUserProfile() {
    const {
        userName,
        setUserName,
        avatar,
        setAvatar,
        email,
        setEmail,
        phone,
        setPhone,
        bio,
        setBio,
        birthDate,
        setBirthDate
    } = useUser();

    function updateName(newName) {
        setUserName(newName);
    }

    function removeAvatar() {
        setAvatar(null);
    }

    function updateEmail(newEmail) {
        setEmail(newEmail);
    }

    function updatePhone(newPhone) {
        setPhone(newPhone);
    }

    function updateBio(newBio) {
        setBio(newBio);
    }

    function updateBirthDate(newDate) {
        setBirthDate(newDate);
    }

    return {
        userName,
        avatar,
        email,
        phone,
        bio,
        birthDate,
        updateName,
        setAvatar,
        removeAvatar,
        updateEmail,
        updatePhone,
        updateBio,
        updateBirthDate
    };
}

export default useUserProfile;