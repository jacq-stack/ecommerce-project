import robotImage from './assets/robot.png';
import userImage from './assets/user.png';
import loadingSpinner from './assets/loading-spinner.gif';

function ChatMessage({ message, sender, type }) {
  return (
    <div className={sender === 'robot' ? 'chat-message-robot' : 'chat-message-user'}>
      {sender === 'robot' && (<img className="chat-message-profile" src={robotImage} alt="robot foto" />)}
      {type === 'image'
        ?
        (<div className="chat-message-text"><img src={loadingSpinner} height='40px' style={{ margin: '-15px' }} alt='loading image' /></div>)
        :
        (<div className="chat-message-text">{message}</div>)}
      {sender === 'user' && (
        <img className="chat-message-profile" src={userImage} alt="user photo" />
      )}
    </div>
  )
}

export default ChatMessage
