import { ApiHelper } from "./ApiHelper";

export interface Employee{
    // Optional values for the employees are written with question mark which shows
    // they could be empty(null)
    employee_id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone_number?: string;
    hire_date: string;
    job_id: string;
    commission_pct?: number;
    manager_id?: number;
    department_id?: number;
    salary: number
}

export class EmployeesEndpoint{
    // Base path for all employees
    private basePath = '/employees';

    // List of required values in employee response
    private requiredFields = [
        'employee_id',
        'first_name',
        'last_name',
        'email',
        'hire_date',
        'job_id',
        'salary'
    ];

    constructor(private apiHelper: ApiHelper){}

    // Create a new employee
    // payload
    async createEmployee(payload: Partial<Employee>, expectedStatus: 201 ):Promise<Employee>{
        const resp = await this.apiHelper.post(this.basePath,payload);
        await this.apiHelper.validateStatus(resp,expectedStatus);
        const body= (await this.apiHelper.getJSON(resp));
        this.apiHelper.constainsKey(body,this.requiredFields);
        return body as Employee;
    }

    async getEmployee(employee_id: number, expectedStatus: 200): Promise<Employee> {
        const resp = await this.apiHelper.get(`${this.basePath}/${employee_id}`);
        await this.apiHelper.validateStatus(resp,expectedStatus);
        const body = (await this.apiHelper.getJSON(resp));
        this.apiHelper.constainsKey(body,this.requiredFields);
        this.apiHelper.constainsKey(body,'employee_id',employee_id );
        return body as Employee;
    }

    async updateEmployee(
        employee_id: number,
        payload: Partial<Employee>,
        fullUpdate : boolean = false,
        expectedStatus: 200
    ): Promise<Employee>{
        const endpoint = `${this.basePath}/${employee_id}`;
        const resp = fullUpdate ? await this.apiHelper.put(endpoint,payload) 
        : await this.apiHelper.patch(endpoint,payload);

        await this.apiHelper.validateStatus(resp,expectedStatus);
        const body = (await this.apiHelper.getJSON(resp));
        return body as Employee;
    }

    

}