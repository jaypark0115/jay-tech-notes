# Competition RTL examples

These are the modules referenced in the design articles. The complete Vivado projects, datasets, weights, and test environments are separate.

## 2025 National Student AI Semiconductor Circuit Design Competition

- [Error encoder](../../../code/competitions/ai-semi/error_encoder.v)
- [LIF neuron](../../../code/competitions/ai-semi/lif_neuron.v)
- [Output controller](ai-semi/controller_top.v)

The output stage splits signed X and Y errors into four directional magnitudes and connects four LIF spikes to the direction outputs. The 99 → 32 → 4 network in the final presentation covers the complete experiment.

## AIX 2026 Deep Learning Hardware Design Competition

- [Descriptor ROM](../../../code/competitions/aix/fastv2_network_desc_rom.v)
- [Packed MAC array](../../../code/competitions/aix/fastv2_mac_array_packed_pair.v)
- [Requantization pipeline](../../../code/competitions/aix/fastv2_postproc_requant_pipe.v)

The examples cover the 22 graph descriptors, 144 packed-pair INT8 MAC lanes, and fixed-point requantization. They illustrate selected parts of the accelerator, which also uses a scheduler, DDR interface, and board design.
