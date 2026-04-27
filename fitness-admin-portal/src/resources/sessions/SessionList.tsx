import { 
    List, 
    Datagrid, 
    TextField, 
    NumberField, 
    DateField, 
    EditButton, 
    DeleteButton,
    Create,
    SimpleForm,
    TextInput,
    DateTimeInput,
    NumberInput,
    ReferenceInput,
    SelectInput,
    Edit
} from 'react-admin';

const transformSessionData = (data: any) => {
    const formatDateTime = (dateStr: string) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        // Format to YYYY-MM-DD HH:mm:ss for MySQL
        const pad = (n: number) => n.toString().padStart(2, '0');
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    };
    return {
        ...data,
        start_time: data.start_time ? formatDateTime(data.start_time) : null,
        end_time: data.end_time ? formatDateTime(data.end_time) : null,
        price: data.price ? Number(data.price) : 0,
    };
};

export const SessionList = () => (
    <List>
        <Datagrid>
            <TextField source="id" />
            <TextField source="title" />
            <TextField source="deskripsi" label="Description" />
            <DateField source="start_time" showTime />
            <DateField source="end_time" showTime />
            <NumberField source="price" locales="id-ID" options={{ style: 'currency', currency: 'IDR' }} />
            <TextField source="status" />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);

export const SessionCreate = () => (
    <Create transform={transformSessionData}>
        <SimpleForm>
            <TextInput source="title" fullWidth />
            <TextInput source="deskripsi" multiline fullWidth label="Description" />
            <ReferenceInput source="trainer_id" reference="user" filter={{ role: 'trainer' }}>
                <SelectInput optionText="nama" label="Trainer" />
            </ReferenceInput>
            <DateTimeInput source="start_time" />
            <DateTimeInput source="end_time" />
            <NumberInput source="price" />
            <SelectInput source="status" choices={[
                { id: 'scheduled', name: 'Scheduled' },
                { id: 'cancelled', name: 'Cancelled' },
                { id: 'completed', name: 'Completed' },
            ]} />
        </SimpleForm>
    </Create>
);

export const SessionEdit = () => (
    <Edit transform={transformSessionData}>
        <SimpleForm>
            <TextInput source="title" fullWidth />
            <TextInput source="deskripsi" multiline fullWidth label="Description" />
            <ReferenceInput source="trainer_id" reference="user" filter={{ role: 'trainer' }}>
                <SelectInput optionText="nama" label="Trainer" />
            </ReferenceInput>
            <DateTimeInput source="start_time" />
            <DateTimeInput source="end_time" />
            <NumberInput source="price" />
            <SelectInput source="status" choices={[
                { id: 'scheduled', name: 'Scheduled' },
                { id: 'cancelled', name: 'Cancelled' },
                { id: 'completed', name: 'Completed' },
            ]} />
        </SimpleForm>
    </Edit>
);

