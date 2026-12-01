import { useState, useEffect } from 'react';
import {
    BackButton,
    Page,
    Container,
    Stack,
    Card,
    Heading,
    Text,
    EmptyState,
} from '~/components/Components'
import auth from '../../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import "./styles/profile.css";

export default function Profile() {
    const [user, setUser]: any = useState({});

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) setUser(user);
        });
    }, []);

    return (
        <Page>
            <Container narrow>
                <Stack gap="lg">
                    <div>
                        <BackButton>Back</BackButton>
                    </div>

                    <Card tone="paper" >
                        <Stack gap="md">
                            <p>Profile Page</p>
                            {
                                user.email ? <p>{user.email}</p> : <></>
                            }
                        </Stack>
                    </Card>

                    <Card tone='lilac' >
                        <Heading>Your Spaces:</Heading>
                        <EmptyState title="No Spaces Saved" >
                            Save some spaces and they will show up here!
                        </EmptyState>
                    </Card>

                    <Card tone="sky">
                        <Heading>Your Events:</Heading>
                        <EmptyState title="No Events" >
                            RSVP to some events, and we'll make sure they're here!
                        </EmptyState>
                    </Card>
                </Stack>
            </Container>
        </Page>
    )
}