
open IN, "cat *.md|"; #$files=glob "*.md";
while(<IN>) {
    s/[\[\]\(\)`="']/ /g;
    print ;
}
close IN;
