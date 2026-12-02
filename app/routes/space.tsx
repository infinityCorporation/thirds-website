import { useState } from 'react';
import { useSearchParams } from "react-router";
import { DROP_POINTS } from "~/data/locations";
import './styles/space.css';
import { useLocation, useNavigate } from "react-router";
import { 
    BulletList, 
    Card, 
    AuthButton, 
    BackButton, 
    Badge, 
    Button, 
    Container, 
    Description, 
    EmptyState, 
    Heading, 
    LabeledCard, 
    Page, 
    Stack, 
    Text, 
    Title,
    FavoriteButton
} from "~/components/Components";
import { useAuthUser } from "~/hooks/useAuthUser";

export default function Space() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { user, loading, signOut } = useAuthUser();
    const [saved, setSaved] = useState(false);

    const id = Number(searchParams.get("id"));
    const space: any = DROP_POINTS.find(x => x.id === id);

    const goBack = () => {
        if (location.key !== "default") {
            navigate(-1);
        } else {
            navigate("/");
        }
    };

    const handleToggleSave = () => {
        if (!user) {
            navigate("/login");
            return;
        }

        setSaved((s) => !s);

        // Add saving logic here when db is set up and api is finished
    }

    const activities = (): string[] => {
        const active_description: string = space.activity_description;
        const description_array: string[] = active_description.split("Group:");

        return description_array;
    }

    const backButton = (
        <button type="button" className="space-back" onClick={goBack}>
            Back to map
        </button>
    );

    if (!space) {
        return (
            <div className="space-main-component">
                <p className="space-not-found">Space not found... try again.</p>
            </div>
        );
    }

    if (!space) {
        return (
            <Page>
                <Container narrow>
                    <Stack gap="lg">
                        <div>
                            <BackButton>Back to map</BackButton>
                        </div>
                        <EmptyState title="Space not found">Try going back and picking another spot.</EmptyState>
                    </Stack>
                </Container>
            </Page>
        );
    }

    return (
        <Page>
            <Container narrow>
                <Stack gap="lg">
                    {/* Top bar */}
                    <div className="space-topbar">
                        <BackButton>Back to map</BackButton>
                        <AuthButton size="sm" user={user} loading={loading} onSignOut={signOut} profileTo="/profile" />
                    </div>

                    {/* Hero */}
                    <header className="space-hero">
                        <Title>{space.name}</Title>
                        <FavoriteButton saved={saved} onToggle={handleToggleSave} />
                    </header>

                    <Description>{space.description}</Description>

                    <LabeledCard label="Hours?">
                        <Text>{space.hours}</Text>
                    </LabeledCard>

                    {/* Activities */}
                    <Card tone="paper">
                        <Heading>What is there to do here?</Heading>
                        <div className="activity-spacer" />
                        <BulletList items={[activities()[0], `Group: ${activities()[1]}`]} />
                    </Card>

                    {/* Events */}
                    <Card tone="paper">
                        <Stack gap="md">
                            <div className="space-events-header">
                                <Heading>Events</Heading>
                                {user && (
                                    <Button
                                        size="sm"
                                        onClick={() => {
                                            navigate('/create/event');
                                        }}
                                    >
                                        Create event
                                    </Button>
                                )}
                            </div>

                            {/* Swap this for a <List> of <ListItem meta={<date>}> once events exist */}
                            <EmptyState title="No events yet">
                                {user
                                    ? "Be the first to plan something here."
                                    : "Sign in to create an event for this space."}
                            </EmptyState>
                        </Stack>
                    </Card>
                </Stack>
            </Container>
        </Page>
    );
}