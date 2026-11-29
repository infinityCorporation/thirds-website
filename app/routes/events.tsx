import { useEffect, useState } from 'react';
import { useAuthUser } from '~/hooks/useAuthUser';
import { 
    Page,
    BackButton,
    Container,
    Stack,
    Card,
    AuthButton
} from '~/components/Components';
import './styles/events.css';

export default function Events() {
    const { user, loading, signOut } = useAuthUser();

    return (
        <Page>
            <Container narrow>
                <Stack gap="md">
                    <div className="welcome-topbar">
                        <span className="welcome-brand">Thirds</span>
                        <AuthButton user={user} loading={loading} onSignOut={signOut} profileTo="/profile" />
                    </div>

                    <p>Events page goes here.</p>
                </Stack>
            </Container>
        </Page>
    )
}