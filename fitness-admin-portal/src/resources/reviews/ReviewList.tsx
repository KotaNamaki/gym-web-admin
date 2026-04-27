import { 
    List, 
    Datagrid, 
    TextField, 
    ReferenceField, 
    DateField, 
    NumberField,
    DeleteButton
} from 'react-admin';

export const ReviewList = () => (
    <List>
        <Datagrid>
            <TextField source="id" />
            <ReferenceField source="user_id" reference="user" label="User">
                <TextField source="nama" />
            </ReferenceField>
            <ReferenceField source="session_id" reference="sessions" label="Session">
                <TextField source="title" />
            </ReferenceField>
            <NumberField source="rating_score" label="Rating" />
            <TextField source="comment" />
            <DateField source="created_at" showTime />
            <DeleteButton />
        </Datagrid>
    </List>
);
