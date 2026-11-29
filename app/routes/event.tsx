import {
    AuthButton,
    Page,
    Container,
    Card,
    Stack,
} from '~/components/Components';
import { useAuthUser } from '~/hooks/useAuthUser';

export default function Event() {
    const { user, loading, signOut } = useAuthUser();

    return (
        <Page>
            <Container narrow>
                <p>Event page for various group events.</p>
            </Container>
        </Page>
    )
}