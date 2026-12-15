const getIntegerEnvironmentValue = (name: string): number => {
    const value = Number(import.meta.env[name]);

    if (!Number.isInteger(value) || value < 0) {
        throw new Error(
            `La variable de entorno ${name} debe ser un número entero no negativo.`
        );
    }

    return value;
};

export const employeeQueryConfig = {
    retryCount: getIntegerEnvironmentValue('VITE_EMPLOYEE_RETRY_COUNT'),
    retryDelayMs: getIntegerEnvironmentValue('VITE_EMPLOYEE_RETRY_DELAY_MS'),
    retryMaxDelayMs: getIntegerEnvironmentValue(
        'VITE_EMPLOYEE_RETRY_MAX_DELAY_MS'
    ),
    staleTimeMs: getIntegerEnvironmentValue('VITE_EMPLOYEE_STALE_TIME_MS'),
    connectionErrorMessage: import.meta.env
        .VITE_EMPLOYEE_CONNECTION_ERROR_MESSAGE,
};