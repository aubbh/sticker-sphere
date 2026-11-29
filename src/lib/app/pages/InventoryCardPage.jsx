import { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { supabase } from "../../services/supabaseClient";

function InventoryCardPage() {
    const { id } = useParams();
    const location = useLocation();
    const [sticker, setSticker] = useState(location.state?.sticker || null);
    const [loading, setLoading] = useState(!location.state?.sticker);

    useEffect(() => {
        // Sticker already known via router Link, no need for an extra request on DB's api
        if (sticker) {
            console.log("Fetched sticker with no extra api's request")
            return;
        }

        // Else: request
        async function fetchSticker() {
            const { data, error } = await supabase
                .from("sticker")
                .select(`
                    id,
                    name,
                    variant (
                        id,
                        image_url,
                        style ( label ),
                        size ( label ),
                        lamination ( label )
                    )
                `)
                .eq("id", id)
                .single();

            if (error) {
                console.error("Erreur Supabase :", error);
            } else {
                setSticker(data);
            }
            setLoading(false);
        }

        fetchSticker();
    }, [id, sticker]);

    if (loading) return <p>Chargement...</p>;
    if (!sticker) return <p>Erreur dans le cahrgement du sticker.</p>;

    return (
        <div>
            <h1>coucou {sticker.name}</h1>
        </div>
    );
}

export default InventoryCardPage;