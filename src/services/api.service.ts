interface IStudent {
    id?: string;
    firstName: string;
    lastName: string;
    age: number;
    teacher: string;
}

const getStudentsApi = async () => {
    const response = await fetch('http://localhost:7070/list');
    const data = await response.json() as IStudent[];
    return data;
}

const createStudentApi = async (student: IStudent) => {
    const response = await fetch('http://localhost:7070/create', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(student)
    })
    return response;
}

const deleteStudentApi = async (id: string) => {
    const response = await fetch(`http://localhost:7070/delete/${id}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    return response;
}

    export { getStudentsApi, createStudentApi, deleteStudentApi };