const DrawerSize = {
    open: 100,
    peek: 30,
    closed: 0,
}

function BottomDrawer({ state = "closed", point, onClose }) {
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
            }}
        >
            <h1>Taille drawer: {DrawerSize[state]}</h1>
            {point && <p>Point #{point.id} ({point.lat}, {point.lng})</p>}
        </div>
    );
}

export default BottomDrawer;