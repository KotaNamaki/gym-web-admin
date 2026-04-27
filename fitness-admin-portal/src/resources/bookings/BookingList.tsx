import { 
    List, 
    Datagrid, 
    TextField, 
    ReferenceField,
    DateField,
    Edit,
    SimpleForm,
    SelectInput
} from 'react-admin';
import { StatusBadge } from '../../components/StatusBadge';

export const BookingList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="id" />
            <ReferenceField source="user_id" reference="user" label="Customer">
                <TextField source="nama" />
            </ReferenceField>
            <ReferenceField source="session_id" reference="sessions" label="Session">
                <TextField source="title" />
            </ReferenceField>
            <DateField source="booking_date" showTime />
            <StatusBadge source="status" />
        </Datagrid>
    </List>
);

export const BookingEdit = () => (
    <Edit>
        <SimpleForm>
            <SelectInput source="status" choices={[
                { id: 'pending', name: 'Pending' },
                { id: 'confirmed', name: 'Confirmed' },
                { id: 'cancelled', name: 'Cancelled' },
                { id: 'completed', name: 'Completed' },
            ]} />
        </SimpleForm>
    </Edit>
);
