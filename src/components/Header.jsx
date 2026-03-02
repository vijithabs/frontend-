function Header(props) {





    return (
        <>
            <nav style={{
                display: 'flex',
                justifyContent: 'right',
                alignItems: 'right',
                padding: '20px',

                border: '1px solid'

            }}>
                <h3 style={{ textAlign: 'right' }}>{props?.user?.username}</h3> <br /><br />
                <p style={{ textAlign: 'right' }}>{props?.user?.email}</p>
                
            </nav>
        </>
    )
}

export default Header;