
function RowItems({icon, title, text}) {
    return (
        <>
            <div class="flex m-8">
                <div>
                    <img className="h-10 w-10 object-cover bg-white p-2 m-1 rounded-lg" src={icon} alt="tfreel hero"/>
                </div>
                <div>
                    <h4 className="text-1xl font-semibold">{title}</h4>
                    <p className="text-pretty text-white">{text}</p>
                </div>
            </div>
        </>
    );
}

export default RowItems