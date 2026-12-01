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
                outline: 'solid 1px black'
            }}
        >
            <div className="spaceHeightL"></div>
            <center><HorizontalLine /></center>

            <div className="spaceHeightL"></div>
            <h1>Taille drawer: {DrawerSize[state]}</h1>
            {point && <p>Point #{point.id} ({point.lat}, {point.lng})</p>}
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