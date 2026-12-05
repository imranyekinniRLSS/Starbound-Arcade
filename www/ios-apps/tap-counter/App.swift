import SwiftUI

@main
struct TapCounterApp: App {
    var body: some Scene {
        WindowGroup {
            TapCounterView()
        }
    }
}

struct TapCounterView: View {
    @State private var count = 0

    var body: some View {
        VStack(spacing: 24) {
            Text("Tap Counter")
                .font(.largeTitle.bold())

            Text("\(count)")
                .font(.system(size: 72, weight: .bold, design: .rounded))
                .accessibilityLabel("Count \(count)")

            HStack(spacing: 16) {
                Button("−") { count -= 1 }
                    .accessibilityLabel("Decrease count")
                Button("+") { count += 1 }
                    .accessibilityLabel("Increase count")
            }
            .font(.title.bold())
            .buttonStyle(.borderedProminent)

            Button("Reset") { count = 0 }
                .buttonStyle(.bordered)
        }
        .padding()
    }
}
