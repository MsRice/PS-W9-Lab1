import type { UserProfileCardProps } from "../../types";


const UserProfileCard = ({
    user,
    showEmail,
    showRole,
    onEdit } : UserProfileCardProps) => {
    return (
        <div className="user__card--wrapper">
            <div className="user__card--info">
                <img className="user__card--img" src={user.avatarUrl} alt="" />
                <div >
                    <h2>{user.name}</h2>
                    {showEmail && <p>{user.email}</p> }
                    {showRole && <p>{user.role}</p> }

                </div>
            </div>
            <button className="user__card--btn" onClick={() => onEdit}>EditProfile</button>
                
        </div>
    );

}

export default UserProfileCard;
