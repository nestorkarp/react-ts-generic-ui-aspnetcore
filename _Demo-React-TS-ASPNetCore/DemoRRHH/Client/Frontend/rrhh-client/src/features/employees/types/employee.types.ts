export interface EmployeeFilterRequest {
    id?: number;
    identityCard?: string | null;
    active?: boolean;
}

export interface EmployeeReadResponse {
    employeeId: number;
    identityCard: string;
    firstname: string;
    lastname: string;
    birthdate: string;
    active: boolean;
    audit_Datetime: string;
}


export interface EmployeeCreateRequest {              
    identityCard: string;              
    firstname: string;                 
    lastname: string;                  
    birthdate: string;                 
    active:  boolean;                             
}                                      

export interface EmployeeCreatePayload {
    employee: EmployeeCreateRequest;
}

export interface EmployeeUpdateRequest {          
    id: number;                   
    firstname: string;                            
    lastname: string;                             
    birthdate: string;                            
    active:  boolean;                             
}                                                 


