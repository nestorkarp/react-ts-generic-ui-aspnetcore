export const isValidBirthdate = (value: string): boolean => {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);

    if (!match) {
        return false;
    }

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);

    if (month < 1 || month > 12 || day < 1) {
        return false;
    }

    const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const daysInMonth = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    return day <= daysInMonth[month - 1];
};

export const toApiBirthdate = (birthdate: string): string => {
    const [day, month, year] = birthdate.split('/');
    return `${year}-${month}-${day}`;
};

export const toFormBirthdate = (birthdate: string): string => {
    const dayFirstFormat = /^(\d{2})[-/](\d{2})[-/](\d{4})$/.exec(birthdate);

    if (dayFirstFormat) {
        return `${dayFirstFormat[1]}/${dayFirstFormat[2]}/${dayFirstFormat[3]}`;
    }

    const isoFormat = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthdate);
    return isoFormat ? `${isoFormat[3]}/${isoFormat[2]}/${isoFormat[1]}` : '';
};