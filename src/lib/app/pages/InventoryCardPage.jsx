import { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { supabase } from "../../services/supabaseClient";
import { Link } from 'react-router-dom';
import NavBar from "../components/NavBar.jsx";

function InventoryCardPage() {
    const { id } = useParams();
    const location = useLocation();
    const [sticker, setSticker] = useState(location.state?.sticker || null);
    const [loading, setLoading] = useState(!location.state?.sticker);
    const [selectedVariantId, setSelectedVariantId] = useState(null);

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
                        *,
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

        const variants = sticker.variant || [];
    }, [id, sticker]);

    if (loading) return <p>Chargement...</p>;
    if (!sticker) return <p>Erreur dans le cahrgement du sticker.</p>;

    const variants = sticker.variant || [];
    const defaultVariant = variants.find((v) => v.style?.label === "Original") || variants[0];
    const currentVariant = variants.find((v) => v.id === selectedVariantId) || defaultVariant;

    const imageUrl = currentVariant?.image_url
        ? supabase.storage
            .from("stickers")
            .getPublicUrl(currentVariant.image_url).data.publicUrl
        : "";

    return (
        <div className="pageLayout">
            <div className="pageLayoutBody">

                <Link to="/inventory">
                    <h1>
                        ⬅︎ Retour aux stickers
                    </h1>
                </Link>

                <div className="spaceHeightXL"></div>

                <div className="variantImg">
                    {imageUrl && (
                        <img
                            src={imageUrl}
                            alt={currentVariant.style?.label || sticker.name}
                        />
                    )}
                </div>

                <div className="spaceHeightXL"></div>

                <h1>{sticker.name}</h1>

                <div className="spaceHeightXL"></div>

                <div className="styleSelector">
                    <p>Styles :</p>
                    {variants.map((variant) => (
                        <button
                            key={variant.id}
                            type="button"
                            onClick={() => setSelectedVariantId(variant.id)}
                            className={variant.id === currentVariant?.id ? "active" : ""}
                        >
                            {variant.style?.label || "Sans style"}
                        </button>
                    ))}
                </div>
                <div className="spaceHeightS"></div>
                {currentVariant && (
                    <div className="variantDetails">
                        <p>
                            Tailles :{" "}
                            {currentVariant.size?.map((s) => s.label).join(", ") || "Aucune"}
                        </p>
                        <div className="spaceHeightS"></div>
                        <p>
                            Laminations :{" "}
                            {currentVariant.lamination?.map((l) => l.label).join(", ") || "Aucune"}
                        </p>
                    </div>
                )}
            </div>
            <NavBar />
        </div>
    );
}

export default InventoryCardPage;