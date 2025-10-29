import styles from '../../components/FormattedTime/FormattedTime.module.scss';

const FormattedTime = ({ time }) => {
   const formatTime = (milliseconds) => {
        const ms = milliseconds % 1000;
        const totalSeconds = Math.floor(milliseconds / 1000);
        const seconds = totalSeconds % 60;
        const totalMinutes = Math.floor(totalSeconds / 60);
        const minutes = totalMinutes % 60;
        const hours = Math.floor(totalMinutes / 60);

        const pad = (num, size) => num.toString().padStart(size, '0');

        return `${pad(hours, 2)}:${pad(minutes, 2)}:${pad(seconds, 2)}.${pad(ms, 3)}`;
   };

  return (
    <div className={styles.timer}>
       {formatTime(time)}
    </div>
  );

};

export default FormattedTime;