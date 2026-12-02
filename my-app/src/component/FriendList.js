import friends from "../datas/friends";
import FriendItem from "./FriendItem";

function FriendList() {
    return (
        <div>
            <h2>My Friends</h2>
            <p>Total Friends: {friends.length}</p>

            {friends.map((friend, index) => (
                <FriendItem key={index} friend={friend} />
            ))}
        </div>
    );
}

export default FriendList;