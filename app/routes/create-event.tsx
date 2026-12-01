import { useEffect, useState } from 'react';
import { useAuthUser } from '~/hooks/useAuthUser';
import "./styles/create-event.css";
import {
    Page,
    Card,
    Button,
    Text,
    Stack,
    Container
} from '~/components/Components';

export default function CreateEvent() {
    const { user, loading, signOut } = useAuthUser();

    return (
        <Page>
            <p>Create event page</p>
        </Page>
    )
}