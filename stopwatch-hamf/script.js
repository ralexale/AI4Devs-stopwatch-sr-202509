/**
 * Timer class - Manages individual stopwatch or countdown functionality
 */
class Timer {
  constructor(id, name, mode, targetTime = 0) {
    this.id = id;
    this.name = name;
    this.milliseconds = mode === 'countdown' ? targetTime : 0;
    this.interval = null;
    this.isRunning = false;
    this.mode = mode; // 'stopwatch' or 'countdown'
    this.targetTime = targetTime; // For countdown mode
    this.audioContext = null;
  }

  /**
   * Start or resume the timer
   */
  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    const baseTime = Date.now();

    // Store the starting milliseconds for resume functionality
    const startingMilliseconds = this.milliseconds;

    this.interval = setInterval(() => {
      const elapsed = Date.now() - baseTime;

      if (this.mode === 'stopwatch') {
        this.milliseconds = startingMilliseconds + elapsed;
      } else {
        // Countdown mode
        this.milliseconds = startingMilliseconds - elapsed;

        if (this.milliseconds <= 0) {
          this.milliseconds = 0;
          this.pause();
          this.onCountdownComplete();
        }
      }

      this.updateDisplay();
    }, 10);
  }

  /**
   * Pause the timer
   */
  pause() {
    if (!this.isRunning) return;

    this.isRunning = false;
    clearInterval(this.interval);
    this.interval = null;
  }

  /**
   * Reset the timer to initial state
   */
  reset() {
    this.pause();

    if (this.mode === 'countdown') {
      this.milliseconds = this.targetTime;
    } else {
      this.milliseconds = 0;
    }

    this.updateDisplay();
  }

  /**
   * Format time to HH:MM:SS:mmm
   * @returns {Object} Formatted time object
   */
  formatTime() {
    const totalSeconds = Math.floor(this.milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((this.milliseconds % 1000));

    return {
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
      milliseconds: String(ms).padStart(3, '0')
    };
  }

  /**
   * Update the display for this specific timer
   */
  updateDisplay() {
    const time = this.formatTime();
    const card = document.querySelector(`[data-timer-id="${this.id}"]`);

    if (card) {
      card.querySelector('.timer-hours').textContent = time.hours;
      card.querySelector('.timer-minutes').textContent = time.minutes;
      card.querySelector('.timer-seconds').textContent = time.seconds;
      card.querySelector('.timer-milliseconds').textContent = time.milliseconds;
    }
  }

  /**
   * Handle countdown completion
   */
  onCountdownComplete() {
    this.playBeep();
    this.showNotification();
  }

  /**
   * Play a beep sound using Web Audio API
   */
  playBeep() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.5);
  }

  /**
   * Show browser notification
   */
  showNotification() {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`Timer Complete: ${this.name}`, {
        body: 'Your countdown timer has finished.',
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="50" font-size="50">⏰</text></svg>'
      });
    }
  }

  /**
   * Cleanup timer on removal
   */
  destroy() {
    this.pause();
  }
}

/**
 * TimerManager class - Manages multiple timer instances
 */
class TimerManager {
  constructor() {
    this.timers = new Map();
    this.nextId = 1;
    this.maxTimers = 10;
    this.selectedType = 'stopwatch';
    this.init();
  }

  /**
   * Initialize event listeners and UI
   */
  init() {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Add timer button
    document.getElementById('addTimerBtn').addEventListener('click', () => this.openModal());

    // Modal controls
    document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
    document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
    document.getElementById('createTimerBtn').addEventListener('click', () => this.createTimer());

    // Type selector in modal
    document.querySelectorAll('.type-btn').forEach(btn => {
      btn.addEventListener('click', () => this.selectType(btn.dataset.type));
    });

    // Close modal on outside click
    document.getElementById('timerModal').addEventListener('click', (e) => {
      if (e.target.id === 'timerModal') {
        this.closeModal();
      }
    });

    // Create initial timer
    this.addTimer('Timer 1', 'stopwatch', 0);
  }

  /**
   * Open the modal for creating a new timer
   */
  openModal() {
    if (this.timers.size >= this.maxTimers) {
      alert(`Maximum ${this.maxTimers} timers allowed`);
      return;
    }

    document.getElementById('timerModal').classList.add('active');
    document.getElementById('timerName').value = '';
    document.getElementById('timerName').focus();
  }

  /**
   * Close the modal
   */
  closeModal() {
    document.getElementById('timerModal').classList.remove('active');
  }

  /**
   * Select timer type in modal
   */
  selectType(type) {
    this.selectedType = type;

    document.querySelectorAll('.type-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.type === type);
    });

    const countdownSettings = document.getElementById('countdownSettings');
    countdownSettings.style.display = type === 'countdown' ? 'block' : 'none';
  }

  /**
   * Create a new timer from modal inputs
   */
  createTimer() {
    const name = document.getElementById('timerName').value.trim() || `Timer ${this.nextId}`;
    const type = this.selectedType;

    let targetTime = 0;
    if (type === 'countdown') {
      const hours = parseInt(document.getElementById('modalHours').value) || 0;
      const minutes = parseInt(document.getElementById('modalMinutes').value) || 0;
      const seconds = parseInt(document.getElementById('modalSeconds').value) || 0;
      targetTime = (hours * 3600 + minutes * 60 + seconds) * 1000;

      if (targetTime === 0) {
        alert('Please set a countdown time greater than 0');
        return;
      }
    }

    this.addTimer(name, type, targetTime);
    this.closeModal();

    // Reset modal
    this.selectedType = 'stopwatch';
    document.getElementById('modalHours').value = 0;
    document.getElementById('modalMinutes').value = 5;
    document.getElementById('modalSeconds').value = 0;
  }

  /**
   * Add a new timer to the manager
   */
  addTimer(name, mode, targetTime = 0) {
    const id = this.nextId++;
    const timer = new Timer(id, name, mode, targetTime);
    this.timers.set(id, timer);

    this.renderTimer(timer);
  }

  /**
   * Render a timer card in the grid
   */
  renderTimer(timer) {
    const grid = document.getElementById('timersGrid');
    const card = document.createElement('div');
    card.className = 'timer-card';
    card.dataset.timerId = timer.id;

    const typeClass = timer.mode === 'stopwatch' ? 'type-stopwatch' : 'type-countdown';
    const typeIcon = timer.mode === 'stopwatch'
      ? '<div class="arrow-icon-small up"></div>'
      : '<div class="arrow-icon-small down"></div>';

    const time = timer.formatTime();

    card.innerHTML = `
      <div class="timer-header">
        <div class="timer-info">
          <h3 class="timer-name">${timer.name}</h3>
          <div class="timer-type ${typeClass}">
            ${typeIcon}
            <span>${timer.mode === 'stopwatch' ? 'Stopwatch' : 'Countdown'}</span>
          </div>
        </div>
        <button class="delete-btn" data-timer-id="${timer.id}" title="Delete timer">&times;</button>
      </div>

      <div class="timer-display-card">
        <span class="timer-hours">${time.hours}</span>
        <span class="timer-separator">:</span>
        <span class="timer-minutes">${time.minutes}</span>
        <span class="timer-separator">:</span>
        <span class="timer-seconds">${time.seconds}</span>
        <span class="timer-milliseconds">${time.milliseconds}</span>
      </div>

      <div class="timer-controls">
        <button class="btn-card btn-start-card" data-timer-id="${timer.id}">Start</button>
        <button class="btn-card btn-reset-card" data-timer-id="${timer.id}">Reset</button>
      </div>
    `;

    grid.appendChild(card);

    // Add event listeners
    card.querySelector('.btn-start-card').addEventListener('click', () => this.toggleTimer(timer.id));
    card.querySelector('.btn-reset-card').addEventListener('click', () => this.resetTimer(timer.id));
    card.querySelector('.delete-btn').addEventListener('click', () => this.deleteTimer(timer.id));
  }

  /**
   * Toggle timer start/pause
   */
  toggleTimer(id) {
    const timer = this.timers.get(id);
    if (!timer) return;

    const card = document.querySelector(`[data-timer-id="${id}"]`);
    const startBtn = card.querySelector('.btn-start-card');

    if (timer.isRunning) {
      timer.pause();
      startBtn.textContent = 'Start';
      startBtn.classList.remove('btn-pause-card');
    } else {
      timer.start();
      startBtn.textContent = 'Pause';
      startBtn.classList.add('btn-pause-card');
    }
  }

  /**
   * Reset a timer
   */
  resetTimer(id) {
    const timer = this.timers.get(id);
    if (!timer) return;

    timer.reset();

    const card = document.querySelector(`[data-timer-id="${id}"]`);
    const startBtn = card.querySelector('.btn-start-card');
    startBtn.textContent = 'Start';
    startBtn.classList.remove('btn-pause-card');
  }

  /**
   * Delete a timer
   */
  deleteTimer(id) {
    const timer = this.timers.get(id);
    if (!timer) return;

    timer.destroy();
    this.timers.delete(id);

    const card = document.querySelector(`[data-timer-id="${id}"]`);
    if (card) {
      card.remove();
    }
  }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new TimerManager();
});
