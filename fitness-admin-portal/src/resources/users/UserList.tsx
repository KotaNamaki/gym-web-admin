import { 
    List, 
    Datagrid, 
    TextField, 
    EmailField, 
    EditButton, 
    DeleteButton,
    Create,
    SimpleForm,
    TextInput,
    SelectInput,
    Edit
} from 'react-admin';

const userFilters = [
    <TextInput label="Search Name" source="nama" alwaysOn />,
    <TextInput label="Search Email" source="email" />,
    <SelectInput label="Role" source="role" choices={[
        { id: 'customer', name: 'Customer' },
        { id: 'trainer', name: 'Trainer' },
        { id: 'admin', name: 'Admin' },
    ]} />,
];

export const UserList = () => (
    <List perPage={20} filters={userFilters}>
        <Datagrid>
            <TextField source="id" />
            <TextField source="nama" label="Name" />
            <EmailField source="email" />
            <TextField source="role" />
            <TextField source="propinsi" label="Province" />
            <TextField source="kota" label="City" />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);

export const UserCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="nama" label="Name" />
            <TextInput source="email" type="email" />
            <TextInput source="password" type="password" />
            <SelectInput source="role" choices={[
                { id: 'customer', name: 'Customer' },
                { id: 'trainer', name: 'Trainer' },
                { id: 'admin', name: 'Admin' },
            ]} />
            <TextInput source="propinsi" label="Province" />
            <TextInput source="kota" label="City" />
        </SimpleForm>
    </Create>
);

export const UserEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="nama" label="Name" />
            <TextInput source="email" type="email" />
            <SelectInput source="role" choices={[
                { id: 'customer', name: 'Customer' },
                { id: 'trainer', name: 'Trainer' },
                { id: 'admin', name: 'Admin' },
            ]} />
            <TextInput source="propinsi" label="Province" />
            <TextInput source="kota" label="City" />
        </SimpleForm>
    </Edit>
);
