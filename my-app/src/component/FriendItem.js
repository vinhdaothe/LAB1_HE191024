function FriendItem({ friend }) {
    function changeFollow(e) {
        e.target.innerText =
            e.target.innerText === "Follow"
                ? "Unfollow"
                : "Follow";
    }

    return (
        <p>
            {friend.name} - {friend.age} - {friend.address}

            <button onClick={changeFollow}>
                {friend.isFollowing ? "Unfollow" : "Follow"}
            </button>
        </p>
    );
}

export default FriendItem;