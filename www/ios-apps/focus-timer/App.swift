import Combine
import SwiftUI

@main
struct FocusTimerApp: App {
    var body: some Scene {
        WindowGroup {
            FocusTimerView()
        }
    }
}

struct FocusTimerView: View {
    @State private var elapsedSeconds = 0
    @State private var isRunning = false

    var body: some View {
        VStack(spacing: 24) {
            Text("Focus Timer")
                .font(.largeTitle.bold())

            Text(timeText)
                .font(.system(size: 64, weight: .bold, design: .rounded))
                .monospacedDigit()
                .accessibilityLabel("\(elapsedSeconds) seconds elapsed")

            HStack(spacing: 16) {
                Button(isRunning ? "Pause" : "Start") {
                    isRunning.toggle()
                }
                .buttonStyle(.borderedProminent)

                Button("Reset") {
                    isRunning = false
                    elapsedSeconds = 0
                }
                .buttonStyle(.bordered)
            }
        }
        .padding()
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in
            if isRunning {
                elapsedSeconds += 1
            }
        }
    }

    private var timeText: String {
        let minutes = elapsedSeconds / 60
        let seconds = elapsedSeconds % 60
        return String(format: "%02d:%02d", minutes, seconds)
    }
}
