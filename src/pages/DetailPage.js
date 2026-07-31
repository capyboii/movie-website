import { useParams } from "react-router-dom";

function DetailPage() {

    const { id } = useParams();

    return (

        <div style={{ padding: "20px" }}>

            <h2>Chi tiết phim</h2>

            <hr />

            <p><strong>Mã phim:</strong> {id}</p>

            <p><strong>Tên phim:</strong> Avatar</p>

            <p><strong>Thể loại:</strong> Khoa học viễn tưởng</p>

            <p><strong>Năm phát hành:</strong> 2022</p>

            <p><strong>Mô tả:</strong></p>

            <p>
                Bộ phim kể về cuộc chiến giữa con người và tộc Na'vi
                trên hành tinh Pandora.
            </p>

        </div>

    );

}

export default DetailPage;