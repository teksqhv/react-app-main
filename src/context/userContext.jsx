import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
    const [userName, setUserName] = useState(() => {
        const savedName = localStorage.getItem("userName");
        if (!savedName || savedName === "Виктор" || savedName === "Viktor") {
            return "Катя";
        }
        return savedName;
    });

    const [avatar, setAvatar] = useState(() => {
        return localStorage.getItem("avatar") || "";
    });

    const [email, setEmail] = useState(() => {
        return localStorage.getItem("email") || "";
    });

    const [phone, setPhone] = useState(() => {
        return localStorage.getItem("phone") || "";
    });

    const [bio, setBio] = useState(() => {
        return localStorage.getItem("bio") || "";
    });

    const [birthDate, setBirthDate] = useState(() => {
        return localStorage.getItem("birthDate") || "";
    });

    useEffect(() => {
        localStorage.setItem("userName", userName);
    }, [userName]);

    useEffect(() => {
        try {
            if (avatar) {
                localStorage.setItem("avatar", avatar);
            } else {
                localStorage.removeItem("avatar");
            }
        } catch (error) {
            console.error("Не удалось сохранить аватарку:", error);
        }
    }, [avatar]);

    useEffect(() => {
        localStorage.setItem("email", email);
    }, [email]);

    useEffect(() => {
        localStorage.setItem("phone", phone);
    }, [phone]);

    useEffect(() => {
        localStorage.setItem("bio", bio);
    }, [bio]);

    useEffect(() => {
        localStorage.setItem("birthDate", birthDate);
    }, [birthDate]);

    return (
        <UserContext.Provider
            value={{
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
            }}
        >
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);

    if (context === null) {
        throw new Error(
            "useUser должен использоваться внутри UserProvider"
        );
    }

    return context;
}