import { supabase } from "../../services/supabaseClient";

const DrawerSize = {
    open: 100,
    peek: 30,
    closed: 0,
}

function BottomDrawer({ state = "closed", point, onClose }) {
    const imageUrl = point?.image
        ? supabase.storage
            .from("points")
            .getPublicUrl(point.image)?.data.publicUrl
        : "";

    return (
        <div
            style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                height: `${DrawerSize[state]}svh`,
                transition: 'height 0.3s ease',
                background: 'white',
                overflow: 'hidden',
                zIndex: 1000, // above the Leaflet map
                outline: 'solid 1px black'
            }}
        >
            <div className="spaceHeightM"></div>
            <center><HorizontalLine /></center>
            <div className="spaceHeightL"></div>

            <div style={{
                display: 'flex',
                justifyContent: 'space-around'
            }}>
                <div>
                    {imageUrl && <img src={imageUrl} alt="" style={{
                        height: '23svh',
                        width: '50svw',
                        objectFit: 'cover',
                        objectPosition: 'center',
                        display: 'block',
                        padding: '0 1.5rem'
                    }} />}
                </div>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-around'
                }}>
                    <div>
                        <button>Vu aujourd'hui</button>
                    </div>
                    <div>
                        <button>Signaler</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function HorizontalLine() {
    return (
        <div
            style={{
                height: '4px',
                width: '30%',
                background: 'black',
                borderRadius: '50px'
            }}
        >
        </div>
    );
}

export { BottomDrawer, HorizontalLine };