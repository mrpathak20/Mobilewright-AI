export const validRegistrationData = {
    name: 'Priyanshu Pathak',
    email: 'priyanshu.test@example.com',
    phone: '9876543210',
    country: 'India',
    gender: 'male',
    interests: ['Electronics', 'Books'],
};

export const invalidEmailData = {
    ...validRegistrationData,
    email: 'not-an-email',
};

export const emptyMandatoryFieldData = {
    name: '',
    email: '',
    phone: '',
};

export const invalidPhoneData = {
    ...validRegistrationData,
    phone: 'abc',
};
