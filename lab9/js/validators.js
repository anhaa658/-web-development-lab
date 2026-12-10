
// 1. Нэр шалгах

function validateName(value) {

    const name = value.trim();

    if (name.length === 0) {
        return {
            valid: false,
            message: "Нэрээ оруулна уу."
        };
    }

    if (name.length < 2 || name.length > 50) {
        return {
            valid: false,
            message: "Нэр 2–50 тэмдэгттэй байх ёстой."
        };
    }

    if (/\p{N}/u.test(name)) {
        return {
            valid: false,
            message: "Нэр тоо агуулах ёсгүй."
        };
    }

    return {
        valid: true,
        message: "",
        value: name
    };
}


// 2. И-мэйл шалгах

function validateEmail(value) {

    if (value.length === 0) {
        return {
            valid: false,
            message: "И-мэйл хаягаа оруулна уу."
        };
    }

    if (/\s/.test(value)) {
        return {
            valid: false,
            message: "И-мэйл зай агуулах ёсгүй."
        };
    }

    const emailPattern =
        /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(value)) {
        return {
            valid: false,
            message: "И-мэйл хаягийн формат буруу байна."
        };
    }

    return {
        valid: true,
        message: "",
        value: value
    };
}


// 3. Нууц үг шалгах

function validatePassword(value) {

    if (value.length < 8) {
        return {
            valid: false,
            message: "Нууц үг дор хаяж 8 тэмдэгттэй байна."
        };
    }

    if (/\s/.test(value)) {
        return {
            valid: false,
            message: "Нууц үг хоосон зай агуулах ёсгүй."
        };
    }

    if (!/[a-zA-Zа-яА-ЯёЁөүӨҮ]/.test(value)) {
        return {
            valid: false,
            message: "Нууц үг латин эсвэл кирилл үсэг агуулна."
        };
    }

    if (!/[0-9]/.test(value)) {
        return {
            valid: false,
            message: "Нууц үг дор хаяж нэг тоо агуулна."
        };
    }

    return {
        valid: true,
        message: ""
    };
}


// 4. Санал хүсэлт шалгах

function validateMessage(value) {

    const message = value.trim();

    if (message.length < 10) {
        return {
            valid: false,
            message: "Санал хүсэлт дор хаяж 10 тэмдэгттэй байна."
        };
    }

    if (message.length > 500) {
        return {
            valid: false,
            message: "Санал хүсэлт 500 тэмдэгтээс хэтрэхгүй."
        };
    }

    return {
        valid: true,
        message: "",
        value: message
    };
}
