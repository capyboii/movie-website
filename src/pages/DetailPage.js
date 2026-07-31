import { useParams } from "react-router-dom";

function DetailPage() {

    const { id } = useParams();

    return (
        <div>

            <h2>Chi tiết phim</h2>

            <p>Mã phim: {id}</p>

        </div>
    );

}

export default DetailPage;