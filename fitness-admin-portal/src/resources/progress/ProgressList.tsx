import { 
    List, 
    Datagrid, 
    TextField, 
    ReferenceField, 
    DateField,
    Create,
    SimpleForm,
    TextInput,
    ReferenceInput,
    SelectInput,
    DeleteButton
} from 'react-admin';

export const ProgressList = () => (
    <List>
        <Datagrid>
            <TextField source="id" />
            <ReferenceField source="user_id" reference="user" label="User">
                <TextField source="nama" />
            </ReferenceField>
            <TextField source="activity" />
            <TextField source="duration" />
            <TextField source="note" />
            <DateField source="created_at" showTime />
            <DeleteButton />
        </Datagrid>
    </List>
);

export const ProgressCreate = () => (
    <Create>
        <SimpleForm>
            <ReferenceInput source="user_id" reference="user">
                <SelectInput optionText="nama" />
            </ReferenceInput>
            <TextInput source="activity" fullWidth />
            <TextInput source="duration" />
            <TextInput source="note" multiline fullWidth />
            <ReferenceInput source="booking_id" reference="bookings">
                <SelectInput optionText="id" />
            </ReferenceInput>
        </SimpleForm>
    </Create>
);
